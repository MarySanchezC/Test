import { DisplayMode, Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  IPropertyPaneDropdownOption,
  IPropertyPaneField,
  PropertyPaneCheckbox,
  PropertyPaneDropdown,
  PropertyPaneTextField,
  PropertyPaneToggle
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'SkillsetAiHubWebPartStrings';
import { IHubProps, IItem, ITEMS, LANGS, LANG_NAME, defaultProps, findItem } from './hub/content';
import { cleanUrl } from './hub/template';
import { readVideo } from './hub/video';
import { HubApp } from './hub/HubApp';

export default class SkillsetAiHubWebPart extends BaseClientSideWebPart<IHubProps> {
  private app: HubApp | undefined;

  protected onInit(): Promise<void> {
    // Completa solo lo que aún no se ha editado en el panel
    const initial: IHubProps = defaultProps();
    Object.keys(initial).forEach((k: string) => { if (this.properties[k] === undefined) this.properties[k] = initial[k]; });
    return super.onInit();
  }

  public render(): void {
    if (!this.app) {
      this.app = new HubApp({
        host: this.domElement,
        defaultLang: this.properties.defaultLang === 'auto' ? this.context.pageContext.cultureInfo.currentUICultureName : String(this.properties.defaultLang || 'es'),
        remember: this.properties.remember !== false,
        onPick: (id: string) => this.pick(id)
      });
    }
    this.app.render(this.properties, this.displayMode === DisplayMode.Edit);
  }

  protected onDispose(): void {
    if (this.app) { this.app.dispose(); this.app = undefined; }
    super.onDispose();
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  /** Clic en un elemento en modo edición: lo abre en el panel. */
  private pick(id: string): void {
    this.properties.editItem = id;
    this.render();
    this.context.propertyPane.open();
    this.context.propertyPane.refresh();
  }

  protected onPropertyPaneFieldChanged(propertyPath: string, oldValue: unknown, newValue: unknown): void {
    super.onPropertyPaneFieldChanged(propertyPath, oldValue, newValue);
    if (propertyPath === 'editLang' && this.app && LANGS.indexOf(String(newValue)) > -1) this.app.lang = String(newValue);
    if (propertyPath === 'editItem' || propertyPath === 'editLang') {
      this.render();
      this.context.propertyPane.refresh();
    }
  }

  private static validateUrl(value: string): string {
    return cleanUrl(value) === undefined ? strings.UrlError : '';
  }

  /** El video acepta además el código para insertar; un enlace para compartir (/:v:/s/) no se puede insertar. */
  private static validateVideo(value: string): string {
    const v: string = String(value || '').trim();
    if (!v || readVideo(v)) return '';
    return cleanUrl(v) && !/\.sharepoint\.com\//i.test(v) ? '' : strings.VideoError;
  }

  private urlField(name: string, label: string, description: string): IPropertyPaneField<unknown> {
    return PropertyPaneTextField(name, {
      label: label,
      description: description,
      placeholder: 'https://',
      onGetErrorMessage: SkillsetAiHubWebPart.validateUrl,
      deferredValidationTime: 400
    });
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    const item: IItem = findItem(String(this.properties.editItem));
    const lang: string = this.app ? this.app.lang : 'es';
    const isLangButton: boolean = item.id.indexOf('lang_') === 0;
    const langOptions: IPropertyPaneDropdownOption[] = LANGS.map((l: string) => ({ key: l, text: LANG_NAME[l] }));

    const what: IPropertyPaneField<unknown>[] = [
      PropertyPaneDropdown('editItem', {
        label: strings.ItemLabel,
        selectedKey: item.id,
        options: ITEMS.map((i: IItem) => ({ key: i.id, text: i.name }))
      })
    ];
    const fields: IPropertyPaneField<unknown>[] = [];

    if (isLangButton) {
      fields.push(PropertyPaneTextField(item.id + '_label', { label: strings.ButtonLabel }));
      fields.push(this.urlField(item.id + '_url', strings.LangUrlLabel, strings.LangUrlHint));
    } else {
      what.push(PropertyPaneDropdown('editLang', { label: strings.EditLangLabel, selectedKey: lang, options: langOptions }));
      const labels: { [field: string]: string } = { title: strings.TitleLabel, text: strings.TextLabel, label: strings.ButtonLabel };
      item.fields.forEach((f: string) => {
        fields.push(PropertyPaneTextField(item.id + '_' + lang + '_' + f, { label: labels[f], multiline: f === 'text' }));
      });
      if (item.id === 'video') {
        fields.push(PropertyPaneTextField('video_' + lang + '_url', {
          label: strings.VideoLabel + ' (' + LANG_NAME[lang] + ')',
          description: strings.VideoHint,
          placeholder: 'https://',
          multiline: true,
          onGetErrorMessage: SkillsetAiHubWebPart.validateVideo,
          deferredValidationTime: 400
        }));
      } else if (item.link) {
        fields.push(this.urlField(item.id + '_' + lang + '_url', strings.UrlLabel + ' (' + LANG_NAME[lang] + ')', strings.UrlHint));
        fields.push(PropertyPaneCheckbox(item.id + '_tab', { text: strings.NewTabLabel }));
      }
      if (item.id === 'video') fields.push(this.urlField('video_img', strings.VideoImageLabel, strings.VideoImageHint));
    }

    return {
      pages: [
        {
          header: { description: strings.PropertyPaneDescription },
          groups: [
            { groupName: strings.WhatGroupName, groupFields: what },
            { groupName: item.name, groupFields: fields },
            {
              groupName: strings.GeneralGroupName,
              groupFields: [
                PropertyPaneDropdown('defaultLang', {
                  label: strings.DefaultLangLabel,
                  options: langOptions.concat([{ key: 'auto', text: strings.AutoLang }])
                }),
                PropertyPaneToggle('remember', { label: strings.RememberLabel })
              ]
            }
          ]
        }
      ]
    };
  }
}
